import { v2 as cloudinary } from 'cloudinary'
import { requireAdminAuth } from '~~/server/utils/auth'

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)

  const config = useRuntimeConfig()
  const cloudName = (config.cloudinaryCloudName as string) || process.env.CLOUDINARY_CLOUD_NAME || ''
  const apiKey = (config.cloudinaryApiKey as string) || process.env.CLOUDINARY_API_KEY || ''
  const apiSecret = (config.cloudinaryApiSecret as string) || process.env.CLOUDINARY_API_SECRET || ''

  if (!cloudName || !apiKey || !apiSecret) {
    throw createError({
      statusCode: 500,
      statusMessage: 'إعدادات Cloudinary غير مكتملة في ملف .env'
    })
  }

  const timestamp = Math.round(Date.now() / 1000)
  const folder = 'elgendy-phone/videos'
  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder },
    apiSecret
  )

  return {
    cloudName,
    apiKey,
    timestamp,
    signature,
    folder
  }
})
