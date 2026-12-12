# Recetario — NativeScript + Angular

Proyecto de práctica basado en el template oficial `template-drawer-navigation-ng`, ampliado para cubrir los 10 requisitos del enunciado. El módulo de recetas conserva la navegación modular y el menú lateral del proyecto anterior.

## Requisitos incluidos

1. **Búsqueda + ListView + FlexboxLayout:** la pantalla principal contiene un `TextField` de búsqueda y un `ListView`; cada elemento usa una plantilla anidada con `FlexboxLayout`.
2. **Listado a detalle:** al tocar un elemento se utiliza `RouterExtensions.navigate(['/recetas', id])` para abrir el detalle.
3. **Pull to refresh:** el componente `PullToRefresh` envuelve al `ListView`. Al deslizar hacia abajo se agrega una receta aleatoria al servicio y se detiene el indicador.
4. **Action dialog:** el botón `⋮ Categoría` abre `Dialogs.action`; la selección actualiza el atributo `categoria` del objeto.
5. **Toast:** se utiliza `Toasty` para confirmar actualización, cambio de categoría y favoritos.
6. **Two-way binding:** el campo de búsqueda usa `[(ngModel)]="termino"`.
7. **Validador personalizado:** `TextoMinimoDirective` valida que el texto de búsqueda tenga al menos dos caracteres.
8. **Gestos:** doble toque y pulsación larga sobre la estrella para alternar favoritos.
9. **Animación:** al hacer doble toque, la estrella rota mediante `View.animate`.
10. **Splash Android:** `App_Resources/Android/src/main/res/drawable/splash_screen.xml` y `values/styles.xml` definen una pantalla inicial personalizada con la imagen local.

También se conserva el módulo `RecetasModule`, su `RecetasRoutingModule`, el servicio inyectable global `RecetaService`, el menú lateral, el icono del proyecto y los estilos separados para Android/iOS del proyecto base.

## Instalación y ejecución

Se requiere Node.js LTS, NativeScript CLI compatible con NativeScript 9, Android Studio y Android SDK configurado.

```bash
npm install
ns doctor android
ns run android
```

Para iOS (requiere macOS y Xcode):

```bash
ns run ios
```

## Plugins añadidos

- `@nativescript-community/ui-pulltorefresh` — control PullToRefresh para Angular NativeScript.
- `@triniwiz/nativescript-toasty` — notificaciones tipo toast.
- `nativescript-ui-sidedrawer` — componente de menú lateral utilizado por la plantilla base.

Si el entorno no tiene instalados los plugins, `npm install` los descarga a partir de `package.json`.

## Notas para la entrega

- La imagen de pasta es un recurso local de demostración (`src/assets/pasta-hero.png`); no depende de internet.
- El contenido y las recetas son datos de ejemplo. El pull-to-refresh genera una receta aleatoria de una lista local.
- La configuración de splash se encuentra en los recursos Android. Si el template base que se utilice cambia el nombre del tema Android en su manifiesto, conserva el nombre de tema del template y aplica a ese estilo el `android:windowBackground` apuntando a `@drawable/splash_screen`.
- El código se entrega como proyecto fuente. No se incluye APK ni se afirma que haya sido compilado en este entorno; ejecutar `npm install` y `ns run android` en un equipo con el SDK configurado para validar la compilación final.
