import { Avatar, Card, CardContent, Rating, Typography } from "@mui/material"
import { Link } from "react-router"

const ReviewList = ({reviews = []}) => {
    return (
    <>
        <Typography variant="h5">Reviews</Typography>
        {reviews.map((r, i) => (
            <Card key={i} sx={{my: 1}}>
                <CardContent sx={{display: 'flex', gap: 2}}>
                    <Link to={`/profile/${(i % 30) + 1}`}>
                        <Avatar>{r.reviewerName[0]}</Avatar>
                    </Link>
                    <div>
                        <Typography fontWeight="bold">{r.reviewerName}</Typography>
                        <Typography variant="caption">
                            {new Date(r.date).toLocaleDateString()}
                        </Typography>
                        <div>
                            <Rating value={r.rating} readOnly precision={0.5}/>
                        </div>
                        <Typography>{r.comment}</Typography>
                    </div>
                </CardContent>
            </Card>
        ))}
    </>
    )
}

export default ReviewList
