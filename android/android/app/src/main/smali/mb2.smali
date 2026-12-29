.class public final Lmb2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;


# instance fields
.field public final W:Lfb2;

.field public final X:Leb2;

.field public final synthetic Y:Lp4;


# direct methods
.method public constructor <init>(Lp4;Lfb2;Leb2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lmb2;->Y:Lp4;

    .line 5
    .line 6
    iput-object p2, p0, Lmb2;->W:Lfb2;

    .line 7
    .line 8
    iput-object p3, p0, Lmb2;->X:Leb2;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 6

    .line 1
    const/4 v4, 0x1

    .line 2
    const/4 v5, 0x0

    .line 3
    iget-object v0, p0, Lmb2;->Y:Lp4;

    .line 4
    .line 5
    const-wide/16 v1, -0x1

    .line 6
    .line 7
    const/4 v3, 0x1

    .line 8
    invoke-virtual/range {v0 .. v5}, Lp4;->a(JZZLjava/io/IOException;)Ljava/io/IOException;

    .line 9
    .line 10
    .line 11
    return-void
.end method
