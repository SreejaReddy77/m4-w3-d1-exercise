import React from 'react';
import { shallow } from 'enzyme';
import MyComponent from './MyComponent';

describe('MyComponent', () => {
  it('should render correctly', () => {
    const component = shallow(<MyComponent />);
    expect(component.exists()).toBe(true);
  });

  it('should render the initial layout', () => {
    const component = shallow(<MyComponent />);
    expect(component.getElements()).toMatchSnapshot();
  });

  it('should create an entry in component state', () => {
    const component = shallow(<MyComponent />);
    const input = component.find('input');

    input.props().onChange({ target: { name: 'myName', value: 'myValue' } });

    expect(component.state('input')).toBeDefined();
  });

  it('should store the event value in component state', () => {
    const component = shallow(<MyComponent />);
    const input = component.find('input');

    input.props().onChange({ target: { name: 'myName', value: 'myValue' } });

    expect(component.state('input')).toEqual('myValue');
  });
});
