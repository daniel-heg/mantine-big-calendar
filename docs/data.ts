export interface PackageData {
  /** Package name as in npm, for example, `mantine-big-calendar` */
  packageName: string;

  /** Description of the package, displayed below the title in documentation */
  packageDescription: string;

  /** Link to the documentation mdx file, used in "Edit this page button" */
  mdxFileUrl: string;

  /** Link to the repository on GitHub, used in header github icon and in "View source code button" */
  repositoryUrl: string;

  /** Link to the license file */
  licenseUrl?: string;

  /** Information about the author of the package */
  author: {
    /** Package author name, for example, `John Doe` */
    name: string;

    /** Author GitHub username, for example, `rtivital` */
    githubUsername: string;
  };
}

export const PACKAGE_DATA: PackageData = {
  packageName: 'mantine-big-calendar',
  packageDescription: '',
  mdxFileUrl: 'https://github.com/daniel-heg/mantine-big-calendar/blob/master/docs/pages/index.mdx',
  repositoryUrl: 'https://github.com/daniel-heg/mantine-big-calendar',
  licenseUrl: 'https://github.com/daniel-heg/mantine-big-calendar/blob/master/LICENSE',
  author: {
    name: 'Daniel Hegedüs',
    githubUsername: 'daniel-heg',
  },
};
