import {render,screen} from '@testing-library/react'
import { Button } from './Button'
import { expect, test } from 'vitest'


test('render Save Button',()=>{
    render(
        <Button/>
    ),
    expect( 
        screen.getByText('Click me')
    ).toBeInTheDocument()

})

