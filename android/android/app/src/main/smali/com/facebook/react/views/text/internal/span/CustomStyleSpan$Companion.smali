.class public final Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$apply(Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;Landroid/graphics/Paint;IILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/res/AssetManager;I)V
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p8}, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;->apply(Landroid/graphics/Paint;IILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/res/AssetManager;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final apply(Landroid/graphics/Paint;IILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/res/AssetManager;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-static {p0, p2, p3, p6, p7}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyStyles(Landroid/graphics/Typeface;IILjava/lang/String;Landroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-static {p0, p8}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyFontWeightAdjustment(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p1, p4}, Landroid/graphics/Paint;->setFontFeatureSettings(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 17
    .line 18
    .line 19
    sget-object p0, Lcom/facebook/react/views/text/ReactTypefaceUtils;->INSTANCE:Lcom/facebook/react/views/text/ReactTypefaceUtils;

    .line 20
    .line 21
    invoke-virtual {p0, p1, p5}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyFontVariationSettings$ReactAndroid(Landroid/graphics/Paint;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    const/4 p0, 0x1

    .line 25
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setSubpixelText(Z)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setLinearText(Z)V

    .line 29
    .line 30
    .line 31
    return-void
.end method
