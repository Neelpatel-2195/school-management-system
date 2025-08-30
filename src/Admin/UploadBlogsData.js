
function UploadBlogsData() {
    return (
        <>
            <section className="upload-blogs-section">
                <div className="upload-blogs-container">
                    <h1>Upload Blogs Data</h1>
                    <form className="upload-blogs-form">
                        <input type="text" name="title" placeholder="Blog Title"required/>
                        <input type="text" name="desc" placeholder="Blog Description"required/>
                        <input type="file" name="file" id="file"required/>
                        <button type="submit">Submit</button>
                    </form>
                </div>
            </section>
        </>
    )
}

export default UploadBlogsData