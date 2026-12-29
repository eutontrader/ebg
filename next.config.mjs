/** @type {import('next').NextConfig} */
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const repoName = process.env.GITHUB_REPOSITORY ? process.env.GITHUB_REPOSITORY.split('/')[1] : '';
const isUserOrOrgPages = repoName.endsWith('.github.io');

const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  ...(isGitHubActions && repoName && !isUserOrOrgPages
    ? {
        basePath: `/${repoName}`,
        assetPrefix: `/${repoName}/`,
      }
    : {}),
};

export default nextConfig;
