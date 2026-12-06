import { Redirect, useLocalSearchParams } from "expo-router";
import App, { isScreen } from "../../App";

export default function ScreenRoute() {
  const { screen } = useLocalSearchParams<{ screen?: string }>();
  if (!isScreen(screen)) {
    return <Redirect href={{ pathname: "/[screen]", params: { screen: "home" } }} />;
  }
  return <App />;
}
