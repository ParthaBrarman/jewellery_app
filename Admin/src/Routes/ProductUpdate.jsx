import React from 'react'
import { useParams } from 'react-router-dom'
import DivWrapper from '../components/DivWrapper';
import Text from '../components/Text'

export default function ProductUpdate() {
  const { id } = useParams();
  return <DivWrapper>
      <DivWrapper>
        <DivWrapper>
          <DivWrapper>
            <DivWrapper>
              <DivWrapper>
                <Text>
                  { id }
                </Text>
              </DivWrapper>
            </DivWrapper>
          </DivWrapper>
        </DivWrapper>
      </DivWrapper>
    </DivWrapper>;
}
