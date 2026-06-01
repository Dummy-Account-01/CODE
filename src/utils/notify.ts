import toast from "react-hot-toast";

export const notify = {
  success: (msg: string) => toast.success(msg),
  error: (msg: string) => toast.error(msg),
  loading: (msg: string) => toast.loading(msg),

  // Custom styled warning toast
  warning: (msg: string) => toast(msg, {
    icon: '⚠️',
    style: {
      border: '1px solid #FFC107',
      padding: '10px 15px',
      color: '#713200',
      background: '#FFFBE6',
    },
  }),
};