import { useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box
} from "@mui/material";

export default function EntryCard() {
  const today = new Date().toISOString().split("T")[0];

  const [text, setText] = useState("");
  const [date, setDate] = useState(today);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const saveEntry = async () => {
    if (!text.trim()) return;

    setLoading(true);

    const res = await fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const analysis = await res.json();
    setResult(analysis);

    await fetch("http://127.0.0.1:8000/diary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        date,
        emotion: analysis["визначена_емоція"],
        confidence: analysis["ймовірність"],
      }),
    });

    setText("");
    setLoading(false);
  };

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          ✍️ Новий запис
        </Typography>

        <TextField
          label="Опишіть ваш день"
          multiline
          rows={5}
          fullWidth
          margin="normal"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <TextField
          type="date"
          fullWidth
          margin="normal"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <Box mt={2}>
          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={saveEntry}
            disabled={loading}
          >
            {loading ? "Зберігаю..." : "Зберегти запис"}
          </Button>
        </Box>

        {result && (
          <Box mt={3}>
            <Typography>
              <b>Емоція:</b> {result["визначена_емоція"]}
            </Typography>
            <Typography>
              <b>Ймовірність:</b> {result["ймовірність"]}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
