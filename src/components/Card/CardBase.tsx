import ButtonMantine from '../../UI/ButtonMantine'
import { useReducer } from 'react';
import Modal from '../Modal/Modal.tsx'
import { Card, Image, Text,} from '@mantine/core';

export type CardType = {
  links: { 
    mission_patch_small?: string;
  }
  mission_name: string;
  rocket: {
    rocket_name: string;
  }
  id: string;
  flight_number: number;
}

type listProps = {
list: CardType[];
}
type ModalState = {
  show: boolean;
  info: CardType | null;
};
type Action =
  | { type: 'show_modal'; info: CardType }
  | { type: 'close_modal' };
function reducer (state : ModalState, action: Action): ModalState {
switch(action.type) {
  case 'show_modal':
    return { 
      show: true,
      info: action.info
    }
    case 'close_modal':
      return {
        ...state,
        show: false,
      }
      default: return state;
}
}

export default function CardBase ({list}:listProps) {
  const Info: ModalState = {
    show: false,
    info: null,
  }
  const [state, dispatch] = useReducer(reducer, Info)
return (
  <>
  {list.map((list) => (
    <Card shadow="sm" padding="md" radius="md" withBorder w={300} key={list.id}>
    <Card.Section>
    <Image src={list.links?.mission_patch_small} height={180} fit="contain" alt={list.mission_name}/> 
    </Card.Section>
    <Text fw={500} size="sm" mt="md">
    {list.mission_name}
    </Text>
    <Text mt="xs" c="dimmed" size="sm">
    {list.rocket?.rocket_name}
    </Text>
    <ButtonMantine
    onClick = {() => dispatch ({
      type: 'show_modal',
      info: list,
    }
    )
  }
    >
      Показать больше
      </ButtonMantine>
    </Card>
  )
    )
    }
    <Modal show={state.show} info={state.info} onClose={() => dispatch ({type: 'close_modal'})}></Modal>
    </>
)
}