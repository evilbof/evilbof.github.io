import { useState } from 'react'
import Icon from '../Icon'
import { siteConfig } from '../../data/content'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section
      id="contact"
      className="relative z-10 pt-section-padding pb-section-padding px-gutter md:px-margin-desktop max-w-canvas mx-auto"
    >
      <div
        className="absolute w-[600px] h-[600px] pointer-events-none z-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, rgba(100, 255, 218, 0.05) 0%, rgba(4, 19, 41, 0) 70%)',
        }}
      />

      <div className="max-w-4xl w-full mx-auto text-center relative z-10">
        <div className="mb-16">
          <h2 className="font-sans text-display-xl md:text-display-xl text-headline-lg-mobile font-bold mb-6 tracking-tight">
            与我联系
          </h2>
          <p className="font-sans text-body-lg text-text-muted max-w-2xl mx-auto">
            我始终欢迎探讨产品设计工作或合作机会。无论您有问题还是只想打个招呼，我都会尽量回复您！
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="flex flex-col gap-8">
            <div className="glass-panel p-8 rounded-xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="font-sans text-headline-md mb-2">电子邮箱</h3>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-label-mono text-text-muted hover:text-primary-container transition-colors inline-flex items-center gap-2"
              >
                <Icon name="mail" size={20} />
                {siteConfig.email}
              </a>
            </div>

            <div className="glass-panel p-8 rounded-xl flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-transform duration-300">
              <h3 className="font-sans text-headline-md mb-4 w-full text-left">微信</h3>
              <div className="w-48 h-48 bg-surface-container-high rounded-lg border border-border-low-opacity flex items-center justify-center mb-4 overflow-hidden relative">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(45deg, #64FFDA 0, #64FFDA 2px, transparent 2px, transparent 8px)',
                  }}
                />
                <span className="font-mono text-label-mono text-text-muted relative z-10">[ 二维码占位符 ]</span>
              </div>
              <p className="font-mono text-code-sm text-text-muted">扫码直接联系</p>
            </div>
          </div>

          <div className="glass-panel p-8 rounded-xl">
            <h3 className="font-sans text-headline-md mb-6">发送消息</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block font-mono text-label-mono text-text-muted mb-2">
                  姓名
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="请输入姓名"
                  className="input-glow"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block font-mono text-label-mono text-text-muted mb-2">
                  邮箱
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="请输入邮箱"
                  className="input-glow"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block font-mono text-label-mono text-text-muted mb-2">
                  留言
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="我能如何帮助您？"
                  rows={4}
                  className="input-glow resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full btn-primary-sweep px-6 py-4 rounded-lg flex justify-center items-center gap-2 hover:scale-[1.02] active:scale-95"
              >
                发送消息
                <Icon name="send" size={20} />
              </button>
              {submitted && (
                <p className="font-mono text-code-sm text-primary-container text-center">消息已发送，感谢联系！</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
