'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Eye, EyeSlash } from '@phosphor-icons/react';

import type { Question } from '@/types/practice';

interface QuestionCardProps {
  question: Question;
  revealed: boolean;
  onToggleReveal: () => void;
}

export function QuestionCard({ question, revealed, onToggleReveal }: QuestionCardProps): React.JSX.Element {
  const [selectedChoice, setSelectedChoice] = React.useState<string>('');

  React.useEffect(() => {
    setSelectedChoice('');
  }, [question.id]);

  return (
    <Card>
      <CardContent>
        <Stack spacing={3}>
          <Box>
            <Typography variant="overline" color="text.secondary">
              {question.section}
            </Typography>
            <Typography variant="h6" sx={{ mt: 1 }}>
              {question.question}
            </Typography>
          </Box>

          {question.code && (
            <Box
              component="pre"
              sx={{
                p: 2,
                bgcolor: 'background.paper',
                border: 1,
                borderColor: 'divider',
                borderRadius: 1,
                overflow: 'auto',
              }}
            >
              <code>{question.code}</code>
            </Box>
          )}

          {question.type === 'mcq' && question.choices && (
            <FormControl component="fieldset">
              <RadioGroup
                aria-label={`question-${question.id}`}
                value={selectedChoice}
                onChange={(e) => setSelectedChoice(e.target.value)}
              >
                {question.choices.map((choice) => (
                  <FormControlLabel
                    key={choice.id}
                    value={choice.id}
                    control={<Radio />}
                    label={choice.text}
                    disabled={revealed}
                    sx={{
                      ...(revealed &&
                        choice.id === question.correctChoiceId && {
                          color: 'success.main',
                          fontWeight: 'bold',
                        }),
                    }}
                  />
                ))}
              </RadioGroup>
            </FormControl>
          )}

          <Button
            variant="outlined"
            startIcon={revealed ? <EyeSlash /> : <Eye />}
            onClick={onToggleReveal}
            sx={{ alignSelf: 'flex-start' }}
          >
            {revealed ? 'Hide Answer' : 'Reveal Answer'}
          </Button>

          {revealed && (
            <Box sx={{ p: 2, bgcolor: 'success.lighter', borderRadius: 1 }}>
              {question.type === 'open-ended' && question.answer && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="success.dark">
                    Answer:
                  </Typography>
                  <Typography>{question.answer}</Typography>
                </Box>
              )}
              <Typography variant="subtitle2" color="success.dark">
                Explanation:
              </Typography>
              <Typography>{question.explanation}</Typography>
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

