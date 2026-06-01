import YesNoSwitch from '@/components/YesNoSwitch';
import { Autocomplete, Box, Button, Checkbox, Divider, FormControlLabel, FormHelperText, Grid, IconButton, InputLabel, MenuItem, Paper, Select, TextField } from '@mui/material';
import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import { useLocation } from 'react-router-dom'
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AddIcon from '@mui/icons-material/Add';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import RichTextEditor from '@/components/RichTextEditor';

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});

const top100Films = [
    { label: 'The Shawshank Redemption', year: 1994 },
    { label: 'The Godfather', year: 1972 },
    { label: 'The Godfather: Part II', year: 1974 },
    { label: 'The Dark Knight', year: 2008 },
    { label: '12 Angry Men', year: 1957 },
    { label: "Schindler's List", year: 1993 },
    { label: 'Pulp Fiction', year: 1994 },
    {
        label: 'The Lord of the Rings: The Return of the King',
        year: 2003,
    },
    { label: 'The Good, the Bad and the Ugly', year: 1966 },
    { label: 'Fight Club', year: 1999 },
    {
        label: 'The Lord of the Rings: The Fellowship of the Ring',
        year: 2001,
    },
    {
        label: 'Star Wars: Episode V - The Empire Strikes Back',
        year: 1980,
    },
    { label: 'Forrest Gump', year: 1994 },
    { label: 'Inception', year: 2010 },
    {
        label: 'The Lord of the Rings: The Two Towers',
        year: 2002,
    },
    { label: "One Flew Over the Cuckoo's Nest", year: 1975 },
    { label: 'Goodfellas', year: 1990 },
    { label: 'The Matrix', year: 1999 },
    { label: 'Seven Samurai', year: 1954 },
    {
        label: 'Star Wars: Episode IV - A New Hope',
        year: 1977,
    },
    { label: 'City of God', year: 2002 },
    { label: 'Se7en', year: 1995 },
    { label: 'The Silence of the Lambs', year: 1991 },
    { label: "It's a Wonderful Life", year: 1946 },
    { label: 'Life Is Beautiful', year: 1997 },
    { label: 'The Usual Suspects', year: 1995 },
    { label: 'Léon: The Professional', year: 1994 },
    { label: 'Spirited Away', year: 2001 },
    { label: 'Saving Private Ryan', year: 1998 },
    { label: 'Once Upon a Time in the West', year: 1968 },
    { label: 'American History X', year: 1998 },
    { label: 'Interstellar', year: 2014 },
    { label: 'Casablanca', year: 1942 },
    { label: 'City Lights', year: 1931 },
    { label: 'Psycho', year: 1960 },
    { label: 'The Green Mile', year: 1999 },
    { label: 'The Intouchables', year: 2011 },
    { label: 'Modern Times', year: 1936 },
    { label: 'Raiders of the Lost Ark', year: 1981 },
    { label: 'Rear Window', year: 1954 },
    { label: 'The Pianist', year: 2002 },
    { label: 'The Departed', year: 2006 },
    { label: 'Terminator 2: Judgment Day', year: 1991 },
    { label: 'Back to the Future', year: 1985 },
    { label: 'Whiplash', year: 2014 },
    { label: 'Gladiator', year: 2000 },
    { label: 'Memento', year: 2000 },
    { label: 'The Prestige', year: 2006 },
    { label: 'The Lion King', year: 1994 },
    { label: 'Apocalypse Now', year: 1979 },
    { label: 'Alien', year: 1979 },
    { label: 'Sunset Boulevard', year: 1950 },
    {
        label: 'Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb',
        year: 1964,
    },
    { label: 'The Great Dictator', year: 1940 },
    { label: 'Cinema Paradiso', year: 1988 },
    { label: 'The Lives of Others', year: 2006 },
    { label: 'Grave of the Fireflies', year: 1988 },
    { label: 'Paths of Glory', year: 1957 },
    { label: 'Django Unchained', year: 2012 },
    { label: 'The Shining', year: 1980 },
    { label: 'WALL·E', year: 2008 },
    { label: 'American Beauty', year: 1999 },
    { label: 'The Dark Knight Rises', year: 2012 },
    { label: 'Princess Mononoke', year: 1997 },
    { label: 'Aliens', year: 1986 },
    { label: 'Oldboy', year: 2003 },
    { label: 'Once Upon a Time in America', year: 1984 },
    { label: 'Witness for the Prosecution', year: 1957 },
    { label: 'Das Boot', year: 1981 },
    { label: 'Citizen Kane', year: 1941 },
    { label: 'North by Northwest', year: 1959 },
    { label: 'Vertigo', year: 1958 },
    {
        label: 'Star Wars: Episode VI - Return of the Jedi',
        year: 1983,
    },
    { label: 'Reservoir Dogs', year: 1992 },
    { label: 'Braveheart', year: 1995 },
    { label: 'M', year: 1931 },
    { label: 'Requiem for a Dream', year: 2000 },
    { label: 'Amélie', year: 2001 },
    { label: 'A Clockwork Orange', year: 1971 },
    { label: 'Like Stars on Earth', year: 2007 },
    { label: 'Taxi Driver', year: 1976 },
    { label: 'Lawrence of Arabia', year: 1962 },
    { label: 'Double Indemnity', year: 1944 },
    {
        label: 'Eternal Sunshine of the Spotless Mind',
        year: 2004,
    },
    { label: 'Amadeus', year: 1984 },
    { label: 'To Kill a Mockingbird', year: 1962 },
    { label: 'Toy Story 3', year: 2010 },
    { label: 'Logan', year: 2017 },
    { label: 'Full Metal Jacket', year: 1987 },
    { label: 'Dangal', year: 2016 },
    { label: 'The Sting', year: 1973 },
    { label: '2001: A Space Odyssey', year: 1968 },
    { label: "Singin' in the Rain", year: 1952 },
    { label: 'Toy Story', year: 1995 },
    { label: 'Bicycle Thieves', year: 1948 },
    { label: 'The Kid', year: 1921 },
    { label: 'Inglourious Basterds', year: 2009 },
    { label: 'Snatch', year: 2000 },
    { label: '3 Idiots', year: 2009 },
    { label: 'Monty Python and the Holy Grail', year: 1975 },
];


function ProductManageDetail() {
    const [isVisible, setIsVisible] = useState(false)
    const location = useLocation();
    const [formData, setFormData] = useState({
        materialCode: "",
        keyMaterial: "",
        productName: "",
        materialDescriptionSap: "",
        goodsName: "",
        brand: "",
        materialDescription: "",
    })

    const [previewImage, setPreviewImage] = useState<string[]>([])

    // const { productTypeId, goodsId, id } = location.state || {}

    // console.log("data", productTypeId, goodsId, id)

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        const file = e.target.files;

        if (!file) return;

        const imageUrl = Array.from(file).map((file) => URL.createObjectURL(file))

        console.log('imageUrl', imageUrl)

        setPreviewImage((prev) => [...prev, ...imageUrl])
    }

    const handleDeleteImage = (deleteIndex: number) => {
        alert(deleteIndex)
        setPreviewImage((prev) =>
            prev.filter((_, index) => index === deleteIndex)
        )
    }

    return (
        <Paper sx={{ px: 3, py: 2 }} >
            <h4 style={{ marginTop: "0px" }}>Add</h4>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ p: 2.5, bgcolor: "#F7F8FA", border: "1px solid #E1E4E8", borderRadius: 1 }}>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Material Code <span style={{ color: "red" }}> *</span></InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialCode}
                            onChange={(e) => setFormData({ ...formData, materialCode: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Key Material <span style={{ color: "red" }}> *</span></InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={1}
                            label="Age"
                            fullWidth
                            size="small"
                            disabled
                        >
                            <MenuItem value={1}>yes</MenuItem>
                            <MenuItem value={0}>No</MenuItem>
                        </Select>
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}>&nbsp;</InputLabel>
                        <Button variant="contained">Get Information</Button>
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Product Name <span style={{ color: "red" }}> *</span></InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.productName}
                            onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Material Description(SAP) <span style={{ color: "red" }}> *</span></InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescriptionSap}
                            onChange={(e) => setFormData({ ...formData, materialDescriptionSap: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid container size={{ xs: 4, md: 4 }}>
                        <Grid size={{ xs: 6, md: 6 }}>
                            <InputLabel sx={{ pb: 1 }}> Goods Name <span style={{ color: "red" }}> *</span></InputLabel>
                            <TextField
                                required
                                id="outlined-required"
                                fullWidth
                                value={formData.goodsName}
                                onChange={(e) => setFormData({ ...formData, goodsName: e.target.value })}
                                size="small"
                            />
                        </Grid>
                        <Grid size={{ xs: 6, md: 6 }}>
                            <InputLabel sx={{ pb: 1 }}> Brand </InputLabel>
                            <TextField
                                required
                                id="outlined-required"
                                fullWidth
                                value={formData.brand}
                                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                size="small"
                            />
                        </Grid>
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}>Locked</InputLabel>
                        <YesNoSwitch />
                    </Grid>
                    <Grid container size={{ xs: 4, md: 4 }}>
                        <Grid size={{ xs: 4, md: 4 }}>
                            <InputLabel sx={{ pb: 1 }}>Is EOL</InputLabel>
                            <YesNoSwitch />
                        </Grid>
                        <Grid size={{ xs: 4, md: 4 }}>
                            <InputLabel sx={{ pb: 1 }}>Is B2B EOL</InputLabel>
                            <YesNoSwitch />
                        </Grid>
                        <Grid size={{ xs: 4, md: 4 }}>
                            <InputLabel sx={{ pb: 1 }}>Out of Stock</InputLabel>
                            <YesNoSwitch checked={true} />
                        </Grid>
                    </Grid>
                    <Grid container size={{ xs: 4, md: 4 }}>
                        <Grid size={{ xs: 4, md: 4 }}>
                            <InputLabel sx={{ pb: 1 }}>Sap Locked</InputLabel>
                            <YesNoSwitch />
                        </Grid>
                        <Grid size={{ xs: 4, md: 4 }}>
                            <InputLabel sx={{ pb: 1 }}>Is Software</InputLabel>
                            <YesNoSwitch />
                        </Grid>
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Material Description <span style={{ color: "red" }}> *</span></InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Full Box </InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Unit Price <span style={{ color: "red" }}> *</span></InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Price Effective Start</InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Price Effective End</InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Warranty Period (month)</InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Unit <span style={{ color: "red" }}> *</span></InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Upc Code</InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Spec Chain Status</InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                            disabled
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> EAN</InputLabel>
                        <TextField
                            required
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Attachment</InputLabel>
                        <Button
                            component="label"
                            role={undefined}
                            variant="contained"
                            tabIndex={-1}
                            startIcon={<CloudUploadIcon />}
                        >
                            Upload
                            <VisuallyHiddenInput
                                type="file"
                                onChange={(event) => console.log(event.target.files)}
                                multiple
                            />
                        </Button>
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Storage Level</InputLabel>
                        <TextField
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                            disabled
                            placeholder='Please Input'
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Safe Stock</InputLabel>
                        <TextField
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                            disabled
                            placeholder='Please Input'
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Product Short Description</InputLabel>
                        <TextField
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                            placeholder='Please Input'
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Category</InputLabel>
                        <TextField
                            id="outlined-required"
                            fullWidth
                            value={formData.materialDescription}
                            onChange={(e) => setFormData({ ...formData, materialDescription: e.target.value })}
                            size="small"
                            placeholder='Please Input'
                        />
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Select Video</InputLabel>
                        <Autocomplete
                            disablePortal
                            options={top100Films}
                            fullWidth
                            size="small"
                            renderInput={(params) => <TextField {...params} />}
                        />
                        <FormHelperText>
                            Tips: The first 20 videos can be selected from the drop-down option, and search video is supported.
                        </FormHelperText>
                    </Grid>
                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Video Cover</InputLabel>
                        <FormControlLabel
                            value="1"
                            control={<Checkbox />}
                            label="Use the original video cover"
                        />
                        <FormHelperText>
                            Tips: After selection, only the video uses the original video cover.
                        </FormHelperText>
                    </Grid>

                    <Grid size={{ xs: 4, md: 4 }}>
                        <InputLabel sx={{ pb: 1 }}> Product Pictures</InputLabel>
                        <Grid container spacing={2}>

                            {previewImage?.map((img, index) => (
                                <Box sx={{ p: 1, border: '1px dashed grey', width: 100, height: 100, position: 'relative', transition: "transform 0.2s ease", }} onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)}>
                                    <img key={index} src={img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                    <Grid sx={{ position: 'absolute', top: 0, left: 0, display: isVisible ? 'flex' : 'none', justifyContent: 'center', alignItems: 'center', height: '100%', width: '100%', background: '#3e3e3ebf' }} >
                                        <IconButton sx={{ color: "white", padding: 0 }}>
                                            <RemoveRedEyeOutlinedIcon />
                                        </IconButton>
                                        <IconButton sx={{ color: "white", padding: 0 }}>
                                            <FileDownloadOutlinedIcon />
                                        </IconButton>
                                        <IconButton sx={{ color: "white", padding: 0 }} onClick={(e: any) => { handleDeleteImage(index) }}>
                                            <DeleteOutlineOutlinedIcon />
                                        </IconButton>
                                    </Grid>
                                </Box>
                            ))}

                            <Button
                                component="label"
                                role={undefined}
                                variant="outlined"
                                tabIndex={-1}
                                // startIcon={<AddIcon />}
                                sx={{ p: 2, border: '1px dashed grey', flexDirection: 'column' }}
                            >
                                <AddIcon />
                                Upload
                                <VisuallyHiddenInput
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    multiple
                                />
                            </Button>
                        </Grid>
                        <FormHelperText>
                            Tips: The first picture will be used as the product list picture and video cover.
                        </FormHelperText>
                    </Grid>
                    <Grid size={{ xs: 12, md: 12 }}>
                        {/* <RequiredLabel text="Version Content" /> */}
                        <InputLabel sx={{ pb: 1 }}> Introduction</InputLabel>
                        <RichTextEditor
                            value={""}
                            onChange={() => console.log("change")}
                            placeholder="Write your policy content here..."
                        />
                    </Grid>

                </Grid>
            </Box>
        </Paper>
    )
}

export default ProductManageDetail