import { Component } from 'react'
export default class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed) return <section role="alert"><h2>Something went wrong</h2><p>Please try again.</p><button type="button" onClick={() => this.setState({ failed: false })}>Try again</button></section>
    return this.props.children
  }
}
