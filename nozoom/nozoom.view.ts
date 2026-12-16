namespace $.$$ {

	export class $bog_demo_nozoom_set extends $.$bog_demo_nozoom_set {

		override font_size() {
			return this.size() + 'px'
		}

		@ $mol_mem
		taps( next?: number ) {
			return next ?? 0
		}

		override tap() {
			this.taps( this.taps() + 1 )
		}

		override tap_title() {
			return `${ super.tap_title() }: ${ this.taps() }`
		}

	}

}
