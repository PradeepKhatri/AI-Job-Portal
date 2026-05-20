import express from 'express'
import router from 'router'

router.post('/jobs', async (req, res) => {
    const apiKey = "";
    const url = process.env.APIFY_LINKEDIN_SCRAPPER;

    const response = await fetch(
        url,
        {
            method: "POST",
            headers: {
            Authorization: apiKey
      }
    });
})