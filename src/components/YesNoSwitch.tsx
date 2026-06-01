import { styled } from "@mui/material/styles";
import Switch, { type SwitchProps } from "@mui/material/Switch";

interface YesNoSwitchProps extends Omit<SwitchProps, "size"> {
  size?: "small" | "medium" | "large";
}

const sizeConfig = {
  small: {
    width: 40,
    height: 18,
    thumbSize: 14,
    translateX: 22,
    fontSize: 10,
    labelOffset: 5,
  },
  medium: {
    width: 55,
    height: 26,
    thumbSize: 22,
    translateX: 29,
    fontSize: 12,
    labelOffset: 8,
  },
  large: {
    width: 70,
    height: 34,
    thumbSize: 30,
    translateX: 36,
    fontSize: 14,
    labelOffset: 10,
  },
};

const YesNoSwitch = styled(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ({ size = "medium", ...rest }: YesNoSwitchProps) => (
    <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...rest} />
  )
)(({ theme, size = "medium" }) => {
  const config = sizeConfig[size];

  return {
    width: config.width,
    height: config.height,
    padding: 0,
    "& .MuiSwitch-switchBase": {
      padding: 0,
      margin: 2,
      transitionDuration: "300ms",
      "&.Mui-checked": {
        transform: `translateX(${config.translateX}px)`,
        color: "#fff",
        "& + .MuiSwitch-track": {
          backgroundColor: "#19459D",
          opacity: 1,
          border: 0,
          "&:before": {
            opacity: 1,
          },
          "&:after": {
            opacity: 0,
          },
        },
        "&.Mui-disabled + .MuiSwitch-track": {
          opacity: 0.5,
        },
      },
      "&.Mui-focusVisible .MuiSwitch-thumb": {
        color: "#33cf4d",
        border: "6px solid #fff",
      },
    },
    "& .MuiSwitch-thumb": {
      boxSizing: "border-box",
      width: config.thumbSize,
      height: config.thumbSize,
    },
    "& .MuiSwitch-track": {
      borderRadius: config.height / 2,
      backgroundColor: "#E9E9EA",
      opacity: 1,
      transition: theme.transitions.create(["background-color"], {
        duration: 500,
      }),
      position: "relative",
      "&:after": {
        content: '"No"',
        position: "absolute",
        right: config.labelOffset,
        top: "50%",
        transform: "translateY(-50%)",
        fontSize: config.fontSize,
        fontWeight: "bold",
        color: "#9E9E9E",
        opacity: 1,
        transition: "opacity 0.3s",
      },
      "&:before": {
        content: '"Yes"',
        position: "absolute",
        left: config.labelOffset,
        top: "50%",
        transform: "translateY(-50%)",
        fontSize: config.fontSize,
        fontWeight: "bold",
        color: "#fff",
        opacity: 0,
        transition: "opacity 0.3s",
      },
    },
  };
});

export default YesNoSwitch;