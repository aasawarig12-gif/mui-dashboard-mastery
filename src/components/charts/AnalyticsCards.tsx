import { Card, CardContent, Typography, Grid } from "@mui/material";

const AnalyticsCards = () => {
  const cards = [
    { title: "Employees", value: 150 },
    { title: "Departments", value: 8 },
    { title: "Projects", value: 23 },
    { title: "Revenue", value: "$250K" },
  ];

  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      {cards.map((card) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={card.title}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                {card.title}
              </Typography>

              <Typography variant="h4">
                {card.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default AnalyticsCards;