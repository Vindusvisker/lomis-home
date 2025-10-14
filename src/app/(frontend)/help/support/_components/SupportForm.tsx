'use client'
import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Send, Loader2 } from 'lucide-react'
import { TimelineContent } from '@/components/ui/timeline-animation'

export default function SupportForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    priority: 'normal',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const formRef = useRef<HTMLDivElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setSubmitStatus('success')
    setFormData({ name: '', email: '', subject: '', priority: 'normal', message: '' })

    // Reset success message after 5 seconds
    setTimeout(() => setSubmitStatus('idle'), 5000)
  }

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.1,
        duration: 0.4,
      },
    }),
    hidden: {
      filter: 'blur(10px)',
      y: 20,
      opacity: 0,
    },
  }

  return (
    <div ref={formRef}>
      <TimelineContent
        as="div"
        animationNum={0}
        timelineRef={formRef}
        customVariants={revealVariants}
        className="bg-white rounded-2xl border-2 border-gray-200 p-8 shadow-lg"
      >
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Send oss en melding</h2>
        <p className="text-gray-600 mb-8">
          Fyll ut skjemaet under, så kommer vi tilbake til deg så snart som mulig.
        </p>

        {submitStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-800"
          >
            ✓ Meldingen din er sendt! Vi kommer tilbake til deg innen 24 timer.
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <TimelineContent
            as="div"
            animationNum={1}
            timelineRef={formRef}
            customVariants={revealVariants}
          >
            <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
              Navn *
            </label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
              placeholder="Ditt fulle navn"
            />
          </TimelineContent>

          {/* Email */}
          <TimelineContent
            as="div"
            animationNum={2}
            timelineRef={formRef}
            customVariants={revealVariants}
          >
            <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
              E-post *
            </label>
            <input
              type="email"
              id="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
              placeholder="din.epost@eksempel.no"
            />
          </TimelineContent>

          {/* Subject */}
          <TimelineContent
            as="div"
            animationNum={3}
            timelineRef={formRef}
            customVariants={revealVariants}
          >
            <label htmlFor="subject" className="block text-sm font-medium text-gray-900 mb-2">
              Emne *
            </label>
            <input
              type="text"
              id="subject"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
              placeholder="Hva gjelder henvendelsen?"
            />
          </TimelineContent>

          {/* Priority */}
          <TimelineContent
            as="div"
            animationNum={4}
            timelineRef={formRef}
            customVariants={revealVariants}
          >
            <label htmlFor="priority" className="block text-sm font-medium text-gray-900 mb-2">
              Prioritet
            </label>
            <select
              id="priority"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all bg-white"
            >
              <option value="low">Lav - Generell henvendelse</option>
              <option value="normal">Normal - Vanlig support</option>
              <option value="high">Høy - Viktig sak</option>
              <option value="urgent">Kritisk - Akutt problem</option>
            </select>
          </TimelineContent>

          {/* Message */}
          <TimelineContent
            as="div"
            animationNum={5}
            timelineRef={formRef}
            customVariants={revealVariants}
          >
            <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
              Melding *
            </label>
            <textarea
              id="message"
              required
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all resize-none"
              placeholder="Beskriv ditt problem eller spørsmål i detalj..."
            />
          </TimelineContent>

          {/* Submit Button */}
          <TimelineContent
            as="div"
            animationNum={6}
            timelineRef={formRef}
            customVariants={revealVariants}
          >
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-14 px-8 rounded-xl text-white font-medium bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 transition-all shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sender...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send melding
                </>
              )}
            </button>
          </TimelineContent>
        </form>
      </TimelineContent>
    </div>
  )
}
