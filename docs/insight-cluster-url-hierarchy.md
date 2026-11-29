# Cluster-level article addresses

All Insights posts with a valid Sanity Topic Cluster now use:
/resources/insights/{main-service-topic}/{topic-cluster}/{article-slug}

Service-wide overview guides without a cluster retain:
/resources/insights/{main-service-topic}/{article-slug}

The shared route builder controls cards, article canonicals, structured data, related reading and sitemap entries. The new three-segment article route validates both the main topic and cluster; mismatched paths return 404. Earlier flat and topic-only article addresses permanently redirect to the complete canonical path. Existing article slug aliases continue to work.

Current solar groups are costs-buying, solar-basics, system-sizing-equipment and installation-maintenance. No article content, cover images or group assignments were removed. Portable Text article links were rewritten to point directly to the canonical clustered URLs.
