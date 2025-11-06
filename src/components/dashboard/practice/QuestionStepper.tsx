'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';

interface QuestionStepperProps {
  currentIndex: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
  onJumpTo: (index: number) => void;
}

export function QuestionStepper({
  currentIndex,
  total,
  onPrevious,
  onNext,
  onJumpTo,
}: QuestionStepperProps): React.JSX.Element {
  const [jumpValue, setJumpValue] = React.useState('');

  const handleJump = () => {
    const num = parseInt(jumpValue, 10);
    if (num >= 1 && num <= total) {
      onJumpTo(num - 1);
      setJumpValue('');
    }
  };

  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
      <Button
        variant="outlined"
        startIcon={<CaretLeft />}
        onClick={onPrevious}
        disabled={currentIndex === 0}
        aria-label="Previous question"
      >
        Previous
      </Button>

      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography>
          Question {currentIndex + 1} of {total}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <TextField
            size="small"
            placeholder="Jump to #"
            value={jumpValue}
            onChange={(e) => setJumpValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleJump()}
            sx={{ width: '100px' }}
            inputProps={{ 'aria-label': 'Jump to question number' }}
          />
          <Button size="small" onClick={handleJump}>
            Go
          </Button>
        </Box>
      </Stack>

      <Button
        variant="outlined"
        endIcon={<CaretRight />}
        onClick={onNext}
        disabled={currentIndex === total - 1}
        aria-label="Next question"
      >
        Next
      </Button>
    </Stack>
  );
}

