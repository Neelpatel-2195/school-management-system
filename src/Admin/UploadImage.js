
function UploadImage() {
    return (
        <>
            <section className="upload-image-section">
                <div className="upload-image-container">
                    <h1>Upload Image</h1>
                    <form className="upload-image-form">
                        <label for="file">Add Image</label>
                        <input type="file" name="file" required/>
                        <button type="submit">Submit</button>
                    </form>
                </div>
            </section>
        </>
    )
}

export default UploadImage