.class final Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/views/text/TextLayoutManager;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "FragmentAttributes"
.end annotation


# instance fields
.field private final height:D

.field private final isAttachment:Z

.field private final length:I

.field private final props:Lcom/facebook/react/views/text/TextAttributeProps;

.field private final reactTag:I

.field private final width:D


# direct methods
.method public constructor <init>(Lcom/facebook/react/views/text/TextAttributeProps;IIZDD)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->props:Lcom/facebook/react/views/text/TextAttributeProps;

    .line 8
    .line 9
    iput p2, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->length:I

    .line 10
    .line 11
    iput p3, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->reactTag:I

    .line 12
    .line 13
    iput-boolean p4, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->isAttachment:Z

    .line 14
    .line 15
    iput-wide p5, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->width:D

    .line 16
    .line 17
    iput-wide p7, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->height:D

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final getHeight()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->height:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getLength()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->length:I

    .line 2
    .line 3
    return p0
.end method

.method public final getProps()Lcom/facebook/react/views/text/TextAttributeProps;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->props:Lcom/facebook/react/views/text/TextAttributeProps;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getReactTag()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->reactTag:I

    .line 2
    .line 3
    return p0
.end method

.method public final getWidth()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final isAttachment()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->isAttachment:Z

    .line 2
    .line 3
    return p0
.end method
