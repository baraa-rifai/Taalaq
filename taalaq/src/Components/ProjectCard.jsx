import React from "react";
import {
  Card, CardContent, CardActions, CardMedia, Typography, Chip, Stack,
  IconButton, Button, Rating, Box
} from "@mui/material";
import { Favorite as FavoriteIcon } from "@mui/icons-material";
import { FavoriteBorder as FavoriteBorderIcon } from "@mui/icons-material";
import { ThumbUp as ThumbUpIcon } from "@mui/icons-material";
import { ThumbUpOutlined as ThumbUpOutlinedIcon } from "@mui/icons-material";
import { Star as StarIcon } from "@mui/icons-material";
import { AttachFile as AttachFileIcon } from "@mui/icons-material";
import { useAuth } from "../Hooks/useAuth";
import { useProjects } from "../Hooks/useProjects";
import { useVotes } from "../Hooks/useVotes";
import { useFeatured } from "../Hooks/useFeatured";

export default function ProjectCard({ project, showVoteButton = false, showStatus = false }) {
  const { currentUser } = useAuth();
  const { favorites, toggleFavorite, rateProject } = useProjects();
  const { toggleVote, getProjectVotes, hasUserVoted } = useVotes();
  const { isProjectFeatured } = useFeatured();

  const userFavs = favorites[currentUser?.id] || [];
  const isFav = userFavs.includes(project.id);
  const voters = getProjectVotes(project.id);
  const voted = hasUserVoted(project.id);
  const featured = isProjectFeatured(project.id);

  const avgRating =
    project.ratings.length > 0
      ? Number((project.ratings.reduce((a, b) => a + b, 0) / project.ratings.length).toFixed(1))
      : 0;

  return (
    <Card
      elevation={3}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 3,
        border: featured ? "2px solid #f59e0b" : "1px solid #e2e8f0",
      }}
    >
      <Box>
        {project.image && (
          <CardMedia
            component="img"
            height="160"
            image={project.image}
            alt={project.title}
            sx={{ objectFit: "cover" }}
          />
        )}

        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
            <Chip label={project.category} size="small" color="primary" variant="outlined" />
            <Stack direction="row" spacing={0.5} alignItems="center">
              {featured && (
                <Chip
                  icon={<StarIcon />}
                  label="Featured"
                  size="small"
                  sx={{ backgroundColor: "#fef3c7", color: "#b45309", fontWeight: "bold" }}
                />
              )}
              {showStatus && (
                <Chip
                  label={project.status.toUpperCase()}
                  size="small"
                  color={
                    project.status === "approved"
                      ? "success"
                      : project.status === "rejected"
                      ? "error"
                      : "warning"
                  }
                />
              )}
            </Stack>
          </Stack>

          <Typography variant="h6" fontWeight="bold" gutterBottom>
            {project.title}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 40 }}>
            {project.description}
          </Typography>

          {project.fileName && (
            <Box mb={1.5}>
              <Chip
                icon={<AttachFileIcon />}
                label={project.fileName}
                size="small"
                color="secondary"
                variant="outlined"
                component={project.fileUrl ? "a" : "div"}
                href={project.fileUrl || undefined}
                target="_blank"
                clickable={Boolean(project.fileUrl)}
              />
            </Box>
          )}

          <Typography variant="caption" color="text.secondary" display="block" mb={1.5}>
            By: <strong>{project.authorName}</strong>
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Rating
              value={avgRating}
              precision={0.5}
              size="small"
              onChange={(e, newValue) => rateProject(project.id, newValue)}
            />
            <Typography variant="caption" color="text.secondary">
              ({avgRating} / {project.ratings.length})
            </Typography>
          </Box>
        </CardContent>
      </Box>

      <CardActions sx={{ px: 2, pb: 2, justifyContent: "space-between" }}>
        <IconButton onClick={() => toggleFavorite(project.id)} color="error">
          {isFav ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>

        {showVoteButton ? (
          <Button
            variant={voted ? "contained" : "outlined"}
            size="small"
            startIcon={voted ? <ThumbUpIcon /> : <ThumbUpOutlinedIcon />}
            onClick={() => toggleVote(project.id)}
          >
            {voted ? "Voted" : "Vote"} ({voters.length})
          </Button>
        ) : (
          <Chip
            icon={<ThumbUpIcon fontSize="small" />}
            label={`${voters.length} Votes`}
            size="small"
            variant="outlined"
          />
        )}
      </CardActions>
    </Card>
  );
}