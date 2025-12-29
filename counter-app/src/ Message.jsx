function Message({ showMessage, messageText }) {
    return (
        <div className="message-container">
            {showMessage && (
                <p className="message-text">
                    {messageText}
                </p>
            )}
        </div>
    )
}

export default Message