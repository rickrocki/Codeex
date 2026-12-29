.class public final Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawableKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final BLUR_RADIUS_SIGMA_SCALE:F = 0.5f

.field public static final MIN_INSET_BOX_SHADOW_SDK_VERSION:I = 0x1d

.field private static final ZERO_RADII:[F


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    const/16 v0, 0x8

    .line 2
    .line 3
    new-array v0, v0, [F

    .line 4
    .line 5
    fill-array-data v0, :array_0

    .line 6
    .line 7
    .line 8
    sput-object v0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawableKt;->ZERO_RADII:[F

    .line 9
    .line 10
    return-void

    .line 11
    :array_0
    .array-data 4
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
        0x0
    .end array-data
.end method

.method public static final synthetic access$getZERO_RADII$p()[F
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/drawable/InsetBoxShadowDrawableKt;->ZERO_RADII:[F

    .line 2
    .line 3
    return-object v0
.end method
