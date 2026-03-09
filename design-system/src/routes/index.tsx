import type { ReactNode } from 'react'

import * as Components from '../components'

interface Route {
	path: string
	title: string
	component: ReactNode
}

export const componentRoutes: Route[] = [
	{
		path: 'accordion',
		title: 'Accordion',
		component: <Components.Accordion />,
	},
	{
		path: 'alert-dialog',
		title: 'AlertDialog',
		component: <Components.AlertDialog />,
	},
	{
		path: 'autocomplete',
		title: 'Autocomplete',
		component: <Components.Autocomplete />,
	},
	{
		path: 'avatar',
		title: 'Avatar',
		component: <Components.Avatar />,
	},
	{
		path: 'button',
		title: 'Button',
		component: <Components.Button />,
	},
	{
		path: 'checkbox',
		title: 'Checkbox',
		component: <Components.Checkbox label='Checkbox Label' />,
	},
	{
		path: 'checkbox-group',
		title: 'CheckboxGroup',
		component: <Components.CheckboxGroup />,
	},
	{
		path: 'collapsible',
		title: 'Collapsible',
		component: <Components.Collapsible />,
	},
	{
		path: 'combobox',
		title: 'Combobox',
		component: <Components.Combobox />,
	},
	{
		path: 'context-menu',
		title: 'ContextMenu',
		component: <Components.ContextMenu />,
	},
	{
		path: 'dialog',
		title: 'Dialog',
		component: <Components.Dialog />,
	},
	{
		path: 'drawer',
		title: 'Drawer',
		component: <Components.Drawer />,
	},
	{
		path: 'field',
		title: 'Field',
		component: <Components.Field />,
	},
	{
		path: 'field-set',
		title: 'FieldSet',
		component: <Components.FieldSet />,
	},
	{
		path: 'form',
		title: 'Form',
		component: <Components.Form />,
	},
	{
		path: 'input',
		title: 'Input',
		component: <Components.Input placeholder='Enter your name' />,
	},
	{
		path: 'menu',
		title: 'Menu',
		component: <Components.Menu />,
	},
	{
		path: 'menu-bar',
		title: 'MenuBar',
		component: <Components.MenuBar />,
	},
	{
		path: 'meter',
		title: 'Meter',
		component: <Components.Meter />,
	},
	{
		path: 'navigation-menu',
		title: 'NavigationMenu',
		component: <Components.NavigationMenu />,
	},
	{
		path: 'number-field',
		title: 'NumberField',
		component: <Components.NumberField />,
	},
	{
		path: 'popover',
		title: 'Popover',
		component: <Components.Popover />,
	},
	{
		path: 'preview-card',
		title: 'PreviewCard',
		component: <Components.PreviewCard />,
	},
	{
		path: 'progress',
		title: 'Progress',
		component: <Components.Progress />,
	},
	{
		path: 'radio',
		title: 'Radio',
		component: <Components.Radio />,
	},
	{
		path: 'scroll-area',
		title: 'ScrollArea',
		component: <Components.ScrollArea />,
	},
	{
		path: 'select',
		title: 'Select',
		component: <Components.Select />,
	},
	{
		path: 'separator',
		title: 'Separator',
		component: <Components.Separator />,
	},
	{
		path: 'slider',
		title: 'Slider',
		component: <Components.Slider />,
	},
	{
		path: 'switch',
		title: 'Switch',
		component: <Components.Switch />,
	},
	{
		path: 'tabs',
		title: 'Tabs',
		component: <Components.Tabs />,
	},
	{
		path: 'toast',
		title: 'Toast',
		component: <Components.Toast />,
	},
	{
		path: 'toggle',
		title: 'Toggle',
		component: <Components.Toggle />,
	},
	{
		path: 'toggle-group',
		title: 'ToggleGroup',
		component: <Components.ToggleGroup />,
	},
	{
		path: 'toolbar',
		title: 'Toolbar',
		component: <Components.Toolbar />,
	},
	{
		path: 'tooltip',
		title: 'Tooltip',
		component: <Components.Tooltip />,
	},
]
