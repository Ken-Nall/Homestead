// Central application state store
type Listener = (state: any) => void;

class Store {
  private state: any;
  private subscribers: Listener[] = [];

  constructor(initialState = {}) {
    this.state = initialState;
  }

  getState() {
    return this.state;
  }

  updateState(newState: any) {
    this.state = {...this.state, ...newState};
    this.notifySubscribers();
  }

  subscribe(listener: Listener) {
    this.subscribers.push(listener);
    return () => {
      this.subscribers = this.subscribers.filter(sub => sub !== listener);
    };
  }

  private notifySubscribers() {
    this.subscribers.forEach(listener => listener(this.state));
  }
}

// Initialize with empty state
const store = new Store({
  assets: [],
  projects: [],
  tasks: []
});

export default store;