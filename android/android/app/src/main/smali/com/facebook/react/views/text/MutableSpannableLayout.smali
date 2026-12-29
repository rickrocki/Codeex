.class public final Lcom/facebook/react/views/text/MutableSpannableLayout;
.super Landroid/text/Layout;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/text/MutableSpannableLayout$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/views/text/MutableSpannableLayout$Companion;


# instance fields
.field private final delegate:Landroid/text/Layout;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/MutableSpannableLayout$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/views/text/MutableSpannableLayout$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/views/text/MutableSpannableLayout;->Companion:Lcom/facebook/react/views/text/MutableSpannableLayout$Companion;

    .line 8
    .line 9
    return-void
.end method

.method private constructor <init>(Landroid/text/Layout;Landroid/text/SpannableString;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    .line 2
    .line 3
    .line 4
    move-result-object v2

    .line 5
    invoke-virtual {p1}, Landroid/text/Layout;->getWidth()I

    .line 6
    .line 7
    .line 8
    move-result v3

    .line 9
    invoke-virtual {p1}, Landroid/text/Layout;->getAlignment()Landroid/text/Layout$Alignment;

    .line 10
    .line 11
    .line 12
    move-result-object v4

    .line 13
    invoke-virtual {p1}, Landroid/text/Layout;->getSpacingMultiplier()F

    .line 14
    .line 15
    .line 16
    move-result v5

    .line 17
    invoke-virtual {p1}, Landroid/text/Layout;->getSpacingAdd()F

    .line 18
    .line 19
    .line 20
    move-result v6

    .line 21
    move-object v0, p0

    .line 22
    move-object v1, p2

    .line 23
    invoke-direct/range {v0 .. v6}, Landroid/text/Layout;-><init>(Ljava/lang/CharSequence;Landroid/text/TextPaint;ILandroid/text/Layout$Alignment;FF)V

    .line 24
    .line 25
    .line 26
    iput-object p1, v0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 27
    .line 28
    return-void
.end method

.method public synthetic constructor <init>(Landroid/text/Layout;Landroid/text/SpannableString;Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 29
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/text/MutableSpannableLayout;-><init>(Landroid/text/Layout;Landroid/text/SpannableString;)V

    return-void
.end method


# virtual methods
.method public getBottomPadding()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/text/Layout;->getBottomPadding()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getEllipsisCount(I)I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getEllipsisCount(I)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getEllipsisStart(I)I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getEllipsisStart(I)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getEllipsizedWidth()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/text/Layout;->getEllipsizedWidth()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getLineContainsTab(I)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineContainsTab(I)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getLineCount()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/text/Layout;->getLineCount()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getLineDescent(I)I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineDescent(I)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getLineDirections(I)Landroid/text/Layout$Directions;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineDirections(I)Landroid/text/Layout$Directions;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public getLineLeft(I)F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineLeft(I)F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getLineMax(I)F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineMax(I)F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getLineRight(I)F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineRight(I)F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getLineStart(I)I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineStart(I)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getLineTop(I)I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineTop(I)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getLineWidth(I)F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineWidth(I)F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getParagraphDirection(I)I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getParagraphDirection(I)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getTopPadding()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/text/Layout;->getTopPadding()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public isFallbackLineSpacingEnabled()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->delegate:Landroid/text/Layout;

    .line 2
    .line 3
    invoke-static {p0}, Lz0;->w(Landroid/text/Layout;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method
