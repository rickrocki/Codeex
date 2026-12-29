.class final Lcom/dsh/mobile/CipherModule$OpenFileResult;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/CipherModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "OpenFileResult"
.end annotation


# instance fields
.field private final blocks:I

.field private final bytes:J

.field private final truncated:Z


# direct methods
.method public constructor <init>(JIZ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lcom/dsh/mobile/CipherModule$OpenFileResult;->bytes:J

    .line 5
    .line 6
    iput p3, p0, Lcom/dsh/mobile/CipherModule$OpenFileResult;->blocks:I

    .line 7
    .line 8
    iput-boolean p4, p0, Lcom/dsh/mobile/CipherModule$OpenFileResult;->truncated:Z

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final getBlocks()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/CipherModule$OpenFileResult;->blocks:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBytes()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/CipherModule$OpenFileResult;->bytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getTruncated()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/CipherModule$OpenFileResult;->truncated:Z

    .line 2
    .line 3
    return p0
.end method
