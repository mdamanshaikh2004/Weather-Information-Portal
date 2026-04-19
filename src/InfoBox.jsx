import "./InfoBox.css";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';
export default function InfoBox({ info }) {
    const INIT_URL = "https://tse4.mm.bing.net/th/id/OIP.IzbPpXY_mJz-AQmGQhnJGAHaE7?pid=Api&P=0&h=180";
    const COLD_URL = "https://tse2.mm.bing.net/th/id/OIP.KOlXU3eT43tFCJ5Rx8cAxgHaE8?pid=Api&P=0&h=180";
    const HOT_URL = "https://tse4.mm.bing.net/th/id/OIP.Hzj5oyFBRktDGcWUksmE7wHaFb?pid=Api&P=0&h=180";
    const RAIN_URL = "https://tse2.mm.bing.net/th/id/OIP.TeCceKRqD09Gfi4E2EPP_wHaEJ?pid=Api&P=0&h=180";
    return (
        <div className="InfoBox">
          
           
           <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
                    image={
                        info.humidity > 80
                            ? RAIN_URL
                            : info.temp > 15
                                ? HOT_URL
                                :COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        <p>Temperatre = {info.temp}&deg;C</p>
                        <p>Humidity = {info.humidity}</p>

                        <p>Min Temp = {info.tempMin }&deg;C</p>
                        <p>Max Temp = {info.tempMax}&deg;C</p>
                        <p>Weather can be descirbed as <i>{info.weather }</i>  feels like = { info.feelsLike}&deg;C</p>
         
        </Typography>
      </CardContent>
     
    </Card>
        </div>
    );
}