export interface Section {
  id: string
  es: string
  en: string
  pages: { slug: string; es: string; en: string }[]
}

// Orden del menú lateral. Cada página existe en docs/<id>/<slug>.md y docs/en/<id>/<slug>.md
export const sections: Section[] = [
  {
    id: 'guide', es: 'Primeros pasos', en: 'Get started',
    pages: [
      { slug: 'introduction', es: 'Qué es Nora ERP', en: 'What Nora ERP is' },
      { slug: 'access', es: 'Entrar al sistema', en: 'Signing in' },
      { slug: 'interface', es: 'Moverse por el sistema', en: 'Finding your way around' },
      { slug: 'first-steps', es: 'Puesta en marcha', en: 'Getting set up' }
    ]
  },
  {
    id: 'me', es: 'Mi espacio', en: 'My space',
    pages: [
      { slug: 'clock', es: 'Marcar entrada, break y salida', en: 'Clocking in and out' },
      { slug: 'attendance', es: 'Mi asistencia', en: 'My attendance' },
      { slug: 'requests', es: 'Permisos y vacaciones', en: 'Leave and vacation' },
      { slug: 'payslips', es: 'Roles de pago, certificado y ficha', en: 'Payslips, certificate and file' }
    ]
  },
  {
    id: 'team', es: 'Mi equipo', en: 'My team',
    pages: [
      { slug: 'attendance', es: 'Control de asistencia', en: 'Attendance control' },
      { slug: 'approvals', es: 'Aprobaciones', en: 'Approvals' },
      { slug: 'shifts', es: 'Malla de turnos', en: 'Shift schedule' },
      { slug: 'reviews', es: 'Evaluación de desempeño', en: 'Performance reviews' }
    ]
  },
  {
    id: 'hr', es: 'Talento Humano', en: 'Human Resources',
    pages: [
      { slug: 'employees', es: 'Empleados', en: 'Employees' },
      { slug: 'employee-file', es: 'La ficha del empleado', en: 'The employee file' },
      { slug: 'clocking-report', es: 'Reporte de marcaciones', en: 'Attendance report' },
      { slug: 'hours', es: 'Horas y recargos', en: 'Hours and surcharges' },
      { slug: 'expirations', es: 'Vencimientos', en: 'Expirations' },
      { slug: 'onboarding', es: 'Ingresos y salidas', en: 'Onboarding and offboarding' },
      { slug: 'training', es: 'Capacitación', en: 'Training' },
      { slug: 'catalogs', es: 'Organigrama, feriados y catálogos', en: 'Org chart, holidays and catalogs' }
    ]
  },
  {
    id: 'payroll', es: 'Nómina', en: 'Payroll',
    pages: [
      { slug: 'monthly', es: 'Nómina del mes', en: 'Monthly payroll' },
      { slug: 'employee-data', es: 'Datos por colaborador', en: 'Employee payroll data' },
      { slug: 'loans', es: 'Préstamos y anticipos', en: 'Loans and advances' },
      { slug: 'settlements', es: 'Liquidaciones', en: 'Settlements' },
      { slug: 'settings', es: 'Configuración de nómina', en: 'Payroll settings' }
    ]
  },
  {
    id: 'reports', es: 'Reportes', en: 'Reports',
    pages: [
      { slug: 'indicators', es: 'Indicadores', en: 'Indicators' },
      { slug: 'excel', es: 'Reportes y certificados', en: 'Reports and certificates' }
    ]
  },
  {
    id: 'admin', es: 'Administración', en: 'Administration',
    pages: [
      { slug: 'users', es: 'Usuarios y accesos', en: 'Users and access' },
      { slug: 'roles', es: 'Roles y permisos', en: 'Roles and permissions' },
      { slug: 'audit', es: 'Auditoría', en: 'Audit log' },
      { slug: 'email', es: 'Correo', en: 'Email' }
    ]
  },
  {
    id: 'help', es: 'Ayuda', en: 'Help',
    pages: [
      { slug: 'troubleshooting', es: 'Solución de problemas', en: 'Troubleshooting' }
    ]
  }
]
