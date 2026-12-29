.class public final synthetic Lcom/dsh/mobile/q;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/concurrent/Callable;


# instance fields
.field public final synthetic a:Lcom/dsh/mobile/UploadJob$BinWindow;

.field public final synthetic b:J


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/UploadJob$BinWindow;J)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/q;->a:Lcom/dsh/mobile/UploadJob$BinWindow;

    .line 5
    .line 6
    iput-wide p2, p0, Lcom/dsh/mobile/q;->b:J

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final call()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/q;->a:Lcom/dsh/mobile/UploadJob$BinWindow;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/dsh/mobile/q;->b:J

    .line 4
    .line 5
    invoke-static {v0, v1, v2}, Lcom/dsh/mobile/UploadJob$BinWindow;->a(Lcom/dsh/mobile/UploadJob$BinWindow;J)Lcom/dsh/mobile/UploadJob$Piece;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
