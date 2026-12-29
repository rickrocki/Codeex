.class public final Lr5;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lrd1;


# instance fields
.field public final W:Lq5;

.field public final X:I

.field public final Y:I

.field public final Z:I


# direct methods
.method public constructor <init>(Landroid/media/Image;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lq5;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lq5;-><init>(Landroid/media/Image;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lr5;->W:Lq5;

    .line 10
    .line 11
    iget p1, v0, Lq5;->a0:I

    .line 12
    .line 13
    iput p1, p0, Lr5;->X:I

    .line 14
    .line 15
    iget p1, v0, Lq5;->b0:I

    .line 16
    .line 17
    iput p1, p0, Lr5;->Y:I

    .line 18
    .line 19
    iget p1, v0, Lq5;->c0:I

    .line 20
    .line 21
    iput p1, p0, Lr5;->Z:I

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 1

    .line 1
    invoke-virtual {p1, p0}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    iget-object p0, p0, Lr5;->W:Lq5;

    .line 9
    .line 10
    invoke-virtual {p0, p1}, Lq5;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Lr5;->W:Lq5;

    .line 2
    .line 3
    invoke-virtual {p0}, Lq5;->close()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 7

    .line 1
    iget v0, p0, Lr5;->X:I

    .line 2
    .line 3
    invoke-static {v0}, Lag1;->h(I)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-object v1, p0, Lr5;->W:Lq5;

    .line 8
    .line 9
    invoke-virtual {v1}, Lq5;->d()J

    .line 10
    .line 11
    .line 12
    move-result-wide v1

    .line 13
    const-string v3, "-w"

    .line 14
    .line 15
    const-string v4, "h"

    .line 16
    .line 17
    const-string v5, "Image-"

    .line 18
    .line 19
    iget v6, p0, Lr5;->Y:I

    .line 20
    .line 21
    invoke-static {v5, v0, v3, v4, v6}, Les2;->n(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    iget p0, p0, Lr5;->Z:I

    .line 26
    .line 27
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string p0, "-t"

    .line 31
    .line 32
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method
