<script setup>
  import { ref, computed } from 'vue';
  import { normalizeTimestamp, getEventSummary, getSeverityDetails } from '../utils/helper.js'; 
  import { getEventType, EventTypes } from '@/enums/EventTypes.ts'

  const selectedFile = ref(null);
  const events = ref([]);
  const errors = ref([]);
  const selectedEventType = ref('all');

  
  const headers = [
    { title: 'S. No', key: 'SNo', align: 'start' },
    { title: 'Timestamp', key: 'normalizedTimestamp' },
    { title: 'Event Type', key: 'type' },
    { title: 'Source', key: 'source' },
    { title: 'Destination', key: 'destination' },
    { title: 'Severity', key: 'severityDetails' },
    { title: 'Log Summary', key: 'summary' },
  ];

  
  const handleSubmit = async () => {
    const file = Array.isArray(selectedFile.value)
      ? selectedFile.value[0]
      : selectedFile.value;

    if (!file) return;

    events.value = [];
    errors.value = [];

    try {
      const fileContent = await file.text();
      processFile(fileContent);
    } catch (error) {
      errors.value.push({ line: 0, reason: `File read error: ${error.message}` });
    }
  };

  const processFile = (rawText) => {
    const lines = rawText.split(/\r?\n/);
    const validRecords = [];
    const errorValues = [];

    lines.forEach((line, index) => {
      const trimmed = line.trim();
      if (!trimmed) return;

      const SNo = index + 1;

      let parsed;
      try {
        parsed = JSON.parse(trimmed);
        if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
          throw new Error('Record is not a valid JSON object');
        }
      } catch (e) {
        errorValues.push({ line: SNo, reason: e.message });
        return;
      }

      const severity = parsed.alert?.severity ?? parsed.severity ?? null;
      const normalizedTimestamp = normalizeTimestamp(parsed.timestamp);
      const summary = getEventSummary(parsed);
      console.log(summary);
      validRecords.push({
        SNo,
        normalizedTimestamp,
        type: getEventType(parsed.event_type),
        source: parsed.src_ip+':'+parsed.src_port,
        destination: parsed.dest_ip+':'+parsed.dest_port,
        severity,
        severityDetails: getSeverityDetails(severity),
        summary,
      });
    });
    console.log(errorValues)
    events.value = validRecords;
    errors.value = errorValues;
  };

  const eventTypeOptions = computed(() => [
    { title: 'All Event Types', value: 'all' },
    ...Object.values(EventTypes).map(type => ({
      title: type.toUpperCase(),
      value: getEventType(type)
    }))
  ]);

  const filteredEvents = computed(() => {
    if (selectedEventType.value === 'all') {
      return events.value;
    }
    return events.value.filter(
      event => event.type === selectedEventType.value
    );
  });

</script>

<template>
  <v-card class="pa-4 mb-6" elevation="1">
    <v-card-title class="text-h6 px-0">Upload the file</v-card-title>
    
    <v-form @submit.prevent="handleSubmit">
      <v-file-input
        v-model="selectedFile"
        accept=".jsonl,.ndjson,.json"
        label="Select a .jsonl file"
        prepend-icon="mdi-file-document-outline"
        variant="outlined"
        show-size
        clearable
      />

      <v-btn
        type="submit"
        color="primary"
        :disabled="!selectedFile"
      >
        Submit
      </v-btn>
    </v-form>
  </v-card>
    
  <v-card>
    <v-alert
      v-if="errors.length > 0"
      type="warning"
      variant="tonal"
      class="mb-6"
      closable
    >
      <div class="font-weight-bold mb-1">
        Skipped {{ errors.length }} record{{ errors.length < 1 ? "s" : "" }}:
      </div>
      <ul class="pl-4 text-body-2">
        <li v-for="err in errors" :key="err.line">
          <strong>Line {{ err.line }}:</strong> {{ err.reason }}
        </li>
      </ul>
    </v-alert>

    <v-card elevation="2">
      <v-card-title class="d-flex align-center justify-space-between">
        <span>Logs ({{ events.length }})</span>
        <v-select
          v-model="selectedEventType"
          :items="eventTypeOptions"
          label="Event Type"
          variant="outlined"
          density="compact"
          hide-details
          style="max-width: 220px; min-width: 180px"
        />
      </v-card-title>

      <v-data-table
        :headers="headers"
        :items="filteredEvents"
        :items-per-page="10"
        class="elevation-1"
      >
        <template #item.normalizedTimestamp="{ item }">
          <span class="text-no-wrap">{{ item.normalizedTimestamp }}</span>
        </template>

        <template #item.severityDetails="{ item }">
          <v-chip
            :color="item.severityDetails.color"
            size="small"
            variant="flat"
          >
            {{ item.severityDetails.label }}
          </v-chip>
        </template>
      </v-data-table>
    </v-card>
  </v-card>
</template>
