.class public final Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;
.super Landroid/text/style/MetricAffectingSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/views/text/internal/span/ReactSpan;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;


# instance fields
.field private final assetManager:Landroid/content/res/AssetManager;

.field private final fontFamily:Ljava/lang/String;

.field private final fontFeatureSettings:Ljava/lang/String;

.field private final fontVariationSettings:Ljava/lang/String;

.field private final fontWeightAdjustment:I

.field private final privateStyle:I

.field private final privateWeight:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->Companion:Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/res/AssetManager;I)V
    .locals 0

    .line 1
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Landroid/text/style/MetricAffectingSpan;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->privateStyle:I

    .line 8
    .line 9
    iput p2, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->privateWeight:I

    .line 10
    .line 11
    iput-object p3, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontFeatureSettings:Ljava/lang/String;

    .line 12
    .line 13
    iput-object p4, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontVariationSettings:Ljava/lang/String;

    .line 14
    .line 15
    iput-object p5, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontFamily:Ljava/lang/String;

    .line 16
    .line 17
    iput-object p6, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->assetManager:Landroid/content/res/AssetManager;

    .line 18
    .line 19
    iput p7, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontWeightAdjustment:I

    .line 20
    .line 21
    return-void
.end method

.method public synthetic constructor <init>(IILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/res/AssetManager;IILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 9

    and-int/lit8 v0, p8, 0x40

    if-eqz v0, :cond_0

    const/4 v0, 0x0

    move v8, v0

    :goto_0
    move-object v1, p0

    move v2, p1

    move v3, p2

    move-object v4, p3

    move-object v5, p4

    move-object v6, p5

    move-object v7, p6

    goto :goto_1

    :cond_0
    move/from16 v8, p7

    goto :goto_0

    .line 22
    :goto_1
    invoke-direct/range {v1 .. v8}, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;-><init>(IILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/res/AssetManager;I)V

    return-void
.end method


# virtual methods
.method public final getFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFontFeatureSettings()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontFeatureSettings:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFontVariationSettings()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontVariationSettings:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStyle()I
    .locals 1

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->privateStyle:I

    .line 2
    .line 3
    const/4 v0, -0x1

    .line 4
    if-ne p0, v0, :cond_0

    .line 5
    .line 6
    const/4 p0, 0x0

    .line 7
    :cond_0
    return p0
.end method

.method public final getWeight()I
    .locals 1

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->privateWeight:I

    .line 2
    .line 3
    const/4 v0, -0x1

    .line 4
    if-ne p0, v0, :cond_0

    .line 5
    .line 6
    const/16 p0, 0x190

    .line 7
    .line 8
    :cond_0
    return p0
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->Companion:Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;

    .line 5
    .line 6
    iget v2, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->privateStyle:I

    .line 7
    .line 8
    iget v3, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->privateWeight:I

    .line 9
    .line 10
    iget-object v4, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontFeatureSettings:Ljava/lang/String;

    .line 11
    .line 12
    iget-object v5, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontVariationSettings:Ljava/lang/String;

    .line 13
    .line 14
    iget-object v6, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontFamily:Ljava/lang/String;

    .line 15
    .line 16
    iget-object v7, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->assetManager:Landroid/content/res/AssetManager;

    .line 17
    .line 18
    iget v8, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontWeightAdjustment:I

    .line 19
    .line 20
    move-object v1, p1

    .line 21
    invoke-static/range {v0 .. v8}, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;->access$apply(Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;Landroid/graphics/Paint;IILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/res/AssetManager;I)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public updateMeasureState(Landroid/text/TextPaint;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->Companion:Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;

    .line 5
    .line 6
    iget v2, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->privateStyle:I

    .line 7
    .line 8
    iget v3, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->privateWeight:I

    .line 9
    .line 10
    iget-object v4, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontFeatureSettings:Ljava/lang/String;

    .line 11
    .line 12
    iget-object v5, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontVariationSettings:Ljava/lang/String;

    .line 13
    .line 14
    iget-object v6, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontFamily:Ljava/lang/String;

    .line 15
    .line 16
    iget-object v7, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->assetManager:Landroid/content/res/AssetManager;

    .line 17
    .line 18
    iget v8, p0, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;->fontWeightAdjustment:I

    .line 19
    .line 20
    move-object v1, p1

    .line 21
    invoke-static/range {v0 .. v8}, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;->access$apply(Lcom/facebook/react/views/text/internal/span/CustomStyleSpan$Companion;Landroid/graphics/Paint;IILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/res/AssetManager;I)V

    .line 22
    .line 23
    .line 24
    return-void
.end method
