import { createTosuWsSocket } from "../_shared/core/websocket.js"

/**
 * Set player details
 * @param {number} playerId - old player id
 * @param {number} clientPlayerId - new player id
 * @param {element} playerSeedEl - player seed element
 * @param {element} avatarEl - player avatar element
 * @returns {number} - new playerId
 */
function setPlayerDetails(playerId, clientPlayerId, avatarEl) {
    if (playerId === clientPlayerId) return playerId

    const hasPlayer = clientPlayerId !== 0
    avatarEl.style.backgroundImage = hasPlayer ? `url("https://a.ppy.sh/${clientPlayerId}")` : ""

    return clientPlayerId   
}

// Avatars
const avatarLeftEl = document.getElementById("avatar-left")
const avatarRightEl = document.getElementById("avatar-right")
let playerLeftId, playerRightId

// Socket Connection
const socket = createTosuWsSocket()
socket.onmessage = async event => {
    const data = JSON.parse(event.data)
    console.log(data)

    // Client information
    const clients = data.tourney.clients
    const client0User = clients[0].user
    const client0UserId = client0User.id
    const client1User = clients[1].user
    const client1UserId = client1User.id
    playerLeftId = setPlayerDetails(playerLeftId, client0UserId, avatarLeftEl)
    playerRightId = setPlayerDetails(playerRightId, client1UserId, avatarRightEl)
}