import { Box, Typography, Stack, Divider, Chip } from '@mui/material';
import { format, startOfDay, differenceInCalendarDays } from 'date-fns';
import ChattingCard from '../ChattingCard/ChattingCard';

export default function ChatHistoryCard({ details }) {

  const formatDate = (date) => {
    const today = startOfDay(new Date());
    const diff = differenceInCalendarDays(today, date);

    if (diff === 0) return "Today's chats";
    if (diff === 1) return "Yesterday's chats";
    return format(date, 'do LLL yyyy');
  };

  return (
    <Box>
      <Divider sx={{ my: 2 }}>
        <Chip 
          label={formatDate(startOfDay(new Date(details.datetime)))} 
          color="primary" 
          variant="outlined"
        />
      </Divider>

      <Stack spacing={{ xs: 2, md: 3 }}>
        {details.chat.map((item, index) => (
          <ChattingCard details={item} readOnly={true} key={index} />
        ))}
      </Stack>
    </Box>
  );
}
