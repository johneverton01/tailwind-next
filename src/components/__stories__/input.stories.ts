import * as Input from '../input';

const meta = {
  title: 'Components/Input',
  component: Input,
} 

const Input as typeof Input = (args) => {

const Template = () => {
  return (
    <Input.Root>
      <Input.Control placeholder='Role' id='role' defaultValue='CTO' />
    </Input.Root>
  )
};

export default meta;

export const Default = Template.bind({});