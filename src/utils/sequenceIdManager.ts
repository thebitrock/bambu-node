let sequenceId: number = 0

/**
 * Returns a monotonically incrementing sequence_id as a string.
 *
 * The P2S firmware (verified against OTA 01.02.00.00) silently drops any
 * request whose `sequence_id` is a JSON number — it only responds when the
 * value is a string. Older firmware on X1/P1/A1 accepts both, so emitting
 * a string here is the compatible choice across the lineup.
 */
export function getSequenceId(): string {
	sequenceId += 1
	return String(sequenceId)
}
