import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'

describe('App.vue', () => {
  it('renders correctly and increments counter', async () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Ex-004 Project Dashboard')
    const button = wrapper.find('button')
    expect(button.text()).toBe('count is 0')
    await button.trigger('click')
    expect(button.text()).toBe('count is 1')
  })
})
