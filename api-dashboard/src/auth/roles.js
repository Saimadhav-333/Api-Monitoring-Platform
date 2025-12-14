export const ROLES = {
  ADMIN: "ADMIN",
  OPERATOR: "OPERATOR",
  VIEWER: "VIEWER"
};

export const ROLE_ACCESS = {
  ADMIN: {
    metrics: true,
    logs: true,
    alerts: true,
    alertAck: true
  },
  OPERATOR: {
    metrics: true,
    logs: true,
    alerts: true,
    alertAck: false
  },
  VIEWER: {
    metrics: true,
    logs: false,
    alerts: false,
    alertAck: false
  }
};
