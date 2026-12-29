.class public final Lce0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lbd1;


# instance fields
.field public final W:Landroid/media/Image$Plane;


# direct methods
.method public constructor <init>(Landroid/media/Image$Plane;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lce0;->W:Landroid/media/Image$Plane;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final f()Ljava/nio/ByteBuffer;
    .locals 0

    .line 1
    iget-object p0, p0, Lce0;->W:Landroid/media/Image$Plane;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/media/Image$Plane;->getBuffer()Ljava/nio/ByteBuffer;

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

.method public final f0()I
    .locals 0

    .line 1
    iget-object p0, p0, Lce0;->W:Landroid/media/Image$Plane;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/media/Image$Plane;->getPixelStride()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final v()I
    .locals 0

    .line 1
    iget-object p0, p0, Lce0;->W:Landroid/media/Image$Plane;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/media/Image$Plane;->getRowStride()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method
