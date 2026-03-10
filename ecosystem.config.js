module.exports = {
  apps: [
    {
      name: 'virolio',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      cwd: '/var/www/virol.io',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      },
      autorestart: true,
      max_restarts: 10,
      min_uptime: '10s',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      error_file: '/var/log/virolio/error.log',
      out_file: '/var/log/virolio/out.log',
      combine_logs: true
    }
  ]
};
