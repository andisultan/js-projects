<script setup lang="ts">
    const props = defineProps<{ slug: string }>();
    const emit = defineEmits<{ posted: []}>();
    const text = ref('');
    async function send() {
        const body = { name: 'Reader', text: text.value };
        await $fetch(`/api/posts/:slug/comments`, { method: 'POST', body });
        text.value;
        emit('posted');
    }
</script>