import { Component, type ReactNode } from "react";

// Vangt een laadfout van een 3D-model op (bijvoorbeeld een .glb die niet gevonden wordt).
// Zonder deze "error boundary" crasht de hele game naar een wit scherm.
// In plaats daarvan tonen we de fallback, zodat de game blijft werken.
type Props = { fallback: ReactNode; children: ReactNode };
type State = { fout: boolean };

export default class ModelFout extends Component<Props, State> {
  state: State = { fout: false };

  static getDerivedStateFromError(): State {
    return { fout: true };
  }

  componentDidCatch(error: unknown) {
    console.error("3D-model kon niet laden:", error);
  }

  render() {
    return this.state.fout ? this.props.fallback : this.props.children;
  }
}
