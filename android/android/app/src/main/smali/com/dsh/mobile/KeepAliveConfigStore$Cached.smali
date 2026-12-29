.class final Lcom/dsh/mobile/KeepAliveConfigStore$Cached;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/KeepAliveConfigStore;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Cached"
.end annotation


# instance fields
.field private final present:Z

.field private final raw:Ljava/lang/String;


# direct methods
.method public constructor <init>(ZLjava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-boolean p1, p0, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->present:Z

    .line 5
    .line 6
    iput-object p2, p0, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->raw:Ljava/lang/String;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getPresent()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->present:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getRaw()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->raw:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
