const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'ndwy9k1c';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';

export { projectId, dataset, apiVersion };
