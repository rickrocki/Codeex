.class public final Lcom/dsh/mobile/MediaPlayerActivity$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/MediaPlayerActivity;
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
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final failSource(Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-static {}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getLive$cp()Lcom/dsh/mobile/MediaPlayerActivity;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->access$onSourceFailed(Lcom/dsh/mobile/MediaPlayerActivity;Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method public final getEvents()Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getEvents$cp()Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getPageOpen()Z
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getPageOpen$cp()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public final setEvents(Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;)V
    .locals 0

    .line 1
    invoke-static {p1}, Lcom/dsh/mobile/MediaPlayerActivity;->access$setEvents$cp(Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final setPageOpen(Z)V
    .locals 0

    .line 1
    invoke-static {p1}, Lcom/dsh/mobile/MediaPlayerActivity;->access$setPageOpen$cp(Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final stopFromService()Z
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getLive$cp()Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_0
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$pausePlayback(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x1

    .line 13
    return p0
.end method

.method public final supplyRange(Ljava/lang/String;JJ)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getLive$cp()Lcom/dsh/mobile/MediaPlayerActivity;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/MediaPlayerActivity;->access$onRangeSupplied(Lcom/dsh/mobile/MediaPlayerActivity;Ljava/lang/String;JJ)V

    .line 11
    .line 12
    .line 13
    :cond_0
    return-void
.end method

.method public final toggleFromNotification()Z
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getLive$cp()Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_0
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$togglePlayback(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x1

    .line 13
    return p0
.end method
