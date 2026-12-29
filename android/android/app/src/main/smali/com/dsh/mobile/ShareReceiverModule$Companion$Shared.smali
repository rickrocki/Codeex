.class final Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/ShareReceiverModule$Companion;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Shared"
.end annotation


# instance fields
.field private final mimeType:Ljava/lang/String;

.field private final source:Ljava/lang/String;

.field private final texts:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final uris:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Landroid/net/Uri;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Ljava/util/List;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/List<",
            "+",
            "Landroid/net/Uri;",
            ">;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;->texts:Ljava/util/List;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;->uris:Ljava/util/List;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;->mimeType:Ljava/lang/String;

    .line 18
    .line 19
    iput-object p4, p0, Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;->source:Ljava/lang/String;

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final getMimeType()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;->mimeType:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSource()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;->source:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTexts()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;->texts:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUris()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Landroid/net/Uri;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;->uris:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method
