import React from 'react';
import { shallow } from 'enzyme';
import App from './App';
import MyComponent from './components/MyComponent';

test('renders MyComponent', () => {
  const wrapper = shallow(<App />);
  expect(wrapper.find(MyComponent)).toHaveLength(1);
});