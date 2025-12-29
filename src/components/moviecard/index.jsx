import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import StarIcon from "@mui/icons-material/Star";
import Icon from "@mui/material/Typography";
import Typography from "@mui/material/Typography";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Grid from "@mui/material/Grid";
import { Chip, IconButton } from "@mui/material";

export default function MovieCard({ movie }) {
  const { Poster, Title, Director, Writer, Runtime, imdbRating, Genre } = movie;
  return (
    <Grid item xs={12} sm={6} md={4} lg={3}>
      <Card
        sx={{
          maxWidth: 345,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          flexWrap: "wrap",
          position: "realative",
          overflow: "hidden",
          transition: "0.35s ease",
          "&:hover": {
            transform: "scale(1.05)",
          },
        }}
      >
        <CardMedia
          sx={{ height: 350, objectFit: "cover" }}
          image={Poster}
          title="movieimage"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {Title}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              display: "flex",
              flexDirection: "row",
            }}
          >
            Directed By : {Director}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              display: "flex",
              flexDirection: "row",
            }}
          >
            Written By : {Writer}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Genre : <Chip label={Genre} />
          </Typography>
        </CardContent>
        <CardActions>
          <IconButton aria-label="add to favorites">
            <FavoriteIcon />
          </IconButton>

          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            Duration : {Runtime}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Icon>
              <StarIcon />
            </Icon>
            <span>{imdbRating}</span>
          </Typography>
        </CardActions>
      </Card>
    </Grid>
  );
}
