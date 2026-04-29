module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
      'src/support/world.ts',
      'src/steps/hooks.ts',
      'src/steps/**/*.steps.ts',
      'src/steps/common/common.steps.ts'
    ],
    paths: ['src/features/**/*.feature'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
      'rerun:reports/@rerun.txt'
    ],
    formatOptions: { snippetInterface: 'async-await' },
    parallel: 1,
    publishQuiet: true
  }
};
