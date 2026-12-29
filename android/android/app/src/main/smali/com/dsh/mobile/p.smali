.class public final synthetic Lcom/dsh/mobile/p;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/concurrent/ThreadFactory;


# instance fields
.field public final synthetic a:Lcom/dsh/mobile/UploadJob;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/UploadJob;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/p;->a:Lcom/dsh/mobile/UploadJob;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final newThread(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/p;->a:Lcom/dsh/mobile/UploadJob;

    .line 2
    .line 3
    invoke-static {p0, p1}, Lcom/dsh/mobile/UploadJob$BinWindow;->b(Lcom/dsh/mobile/UploadJob;Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
